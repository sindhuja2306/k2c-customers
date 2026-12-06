from pydantic import BaseModel, ConfigDict


class MessageResponse(BaseModel):
    success: bool = True
    message: str


class ConfiguredModel(BaseModel):
    model_config = ConfigDict(extra="forbid")
