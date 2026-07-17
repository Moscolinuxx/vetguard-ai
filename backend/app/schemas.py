from typing import Any, Literal
from pydantic import BaseModel, EmailStr
class RegisterRequest(BaseModel): fullName: str; email: EmailStr; password: str; role: str = 'Dog Owner'
class LoginRequest(BaseModel): email: EmailStr; password: str
class UserResponse(BaseModel): id: str; fullName: str; email: str; role: str
class DogPayload(BaseModel): id: str|None=None; userId: str; name: str; breed: str; sex: str; ageMonths: int; weightKg: float; vaccinationStatus: str; dewormingStatus: str; livingEnvironment: str='Mixed'; lastVetVisit: str=''; currentRiskStatus: str|None=None; lastScreeningDate: str|None=None
class ScreeningPayload(BaseModel): userId: str; dogId: str; dogName: str; modelInput: dict[str, Any]; humanExposure: dict[str, Any]; observation: str=''
class ReminderPayload(BaseModel): id: str|None=None; userId: str; dogId: str; dogName: str; title: str; frequency: str; nextDate: str
