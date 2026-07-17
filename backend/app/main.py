from __future__ import annotations
import hashlib, json, os, uuid
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.database import get_connection, initialize_database, loads
from app.schemas import RegisterRequest, LoginRequest, UserResponse, DogPayload, ScreeningPayload, ReminderPayload
from app.services.model_service import predict, model_info
app = FastAPI(title='VetGuard AI API', version='1.0.0')
origin = os.getenv('FRONTEND_ORIGIN','http://localhost:3000')
app.add_middleware(CORSMiddleware, allow_origins=[origin,'http://localhost:3000','http://127.0.0.1:3000'], allow_origin_regex=r'https://.*\.vercel\.app', allow_credentials=True, allow_methods=['*'], allow_headers=['*'])
def h(p:str): return hashlib.sha256(p.encode()).hexdigest()
@app.on_event('startup')
def startup(): initialize_database()
@app.get('/')
def root(): return {'service':'VetGuard AI API','status':'running','docs':'/docs'}
@app.get('/health')
def health(): return {'status':'ok'}
@app.get('/model/info')
def info(): return model_info()
@app.post('/auth/register', response_model=UserResponse)
def register(payload: RegisterRequest):
    user_id=str(uuid.uuid4())
    try:
        with get_connection() as conn:
            conn.execute('INSERT INTO users(id,full_name,email,password_hash,role) VALUES(?,?,?,?,?)',(user_id,payload.fullName,payload.email.lower(),h(payload.password),payload.role))
    except Exception as exc: raise HTTPException(400,'Email already exists') from exc
    return UserResponse(id=user_id, fullName=payload.fullName, email=payload.email.lower(), role=payload.role)
@app.post('/auth/login')
def login(payload: LoginRequest):
    with get_connection() as conn: row=conn.execute('SELECT * FROM users WHERE email=?',(payload.email.lower(),)).fetchone()
    if not row or row['password_hash']!=h(payload.password): raise HTTPException(401,'Invalid email or password')
    user=UserResponse(id=row['id'],fullName=row['full_name'],email=row['email'],role=row['role'])
    return {'accessToken':f'token-{user.id}','user':user}
@app.get('/dogs')
def dogs(user_id: str):
    with get_connection() as conn: rows=conn.execute('SELECT data_json FROM dogs WHERE user_id=? ORDER BY created_at DESC',(user_id,)).fetchall()
    return [loads(r['data_json']) for r in rows]
@app.post('/dogs')
def add_dog(payload: DogPayload):
    data=payload.model_dump(); data['id']=data.get('id') or str(uuid.uuid4()); data['currentRiskStatus']='Low Risk'; data['lastScreeningDate']='Not screened yet'
    with get_connection() as conn: conn.execute('INSERT INTO dogs(id,user_id,data_json) VALUES(?,?,?)',(data['id'],data['userId'],json.dumps(data)))
    return data
@app.post('/screenings')
def add_screening(payload: ScreeningPayload):
    result=predict(payload.modelInput, payload.humanExposure, payload.observation)
    data={**payload.model_dump(), 'id':str(uuid.uuid4()), 'date':__import__('datetime').date.today().isoformat(), 'result':result, 'status':'Closed' if result['riskLevel']=='Low Risk' else 'Pending Review'}
    with get_connection() as conn:
        conn.execute('INSERT INTO screenings(id,user_id,dog_id,dog_name,data_json) VALUES(?,?,?,?,?)',(data['id'],payload.userId,payload.dogId,payload.dogName,json.dumps(data)))
        rows=conn.execute('SELECT data_json FROM dogs WHERE id=?',(payload.dogId,)).fetchall()
        if rows:
            dog=loads(rows[0]['data_json']); dog['currentRiskStatus']=result['riskLevel']; dog['lastScreeningDate']=data['date']; conn.execute('UPDATE dogs SET data_json=? WHERE id=?',(json.dumps(dog),payload.dogId))
    return data
@app.get('/screenings')
def screenings(user_id: str|None=None):
    with get_connection() as conn:
        rows=conn.execute('SELECT data_json FROM screenings WHERE user_id=? ORDER BY created_at DESC',(user_id,)).fetchall() if user_id else conn.execute('SELECT data_json FROM screenings ORDER BY created_at DESC').fetchall()
    return [loads(r['data_json']) for r in rows]
@app.get('/diseases')
def diseases(): return json.loads((Path(__file__).parent/'data'/'diseases.json').read_text())
@app.post('/reminders')
def add_reminder(payload: ReminderPayload):
    data=payload.model_dump(); data['id']=data.get('id') or str(uuid.uuid4())
    with get_connection() as conn: conn.execute('INSERT INTO reminders(id,user_id,data_json) VALUES(?,?,?)',(data['id'],data['userId'],json.dumps(data)))
    return data
@app.get('/reminders')
def reminders(user_id: str):
    with get_connection() as conn: rows=conn.execute('SELECT data_json FROM reminders WHERE user_id=? ORDER BY created_at DESC',(user_id,)).fetchall()
    return [loads(r['data_json']) for r in rows]
@app.get('/analytics/admin')
def analytics():
    with get_connection() as conn:
        users=conn.execute('SELECT COUNT(*) c FROM users').fetchone()['c']; dogs=conn.execute('SELECT COUNT(*) c FROM dogs').fetchone()['c']; screens=conn.execute('SELECT COUNT(*) c FROM screenings').fetchone()['c']
    return {'totalUsers':users,'totalDogs':dogs,'totalScreenings':screens,'reviewCases':0,'model':model_info()}
