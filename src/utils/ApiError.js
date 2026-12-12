class ApiError extends Error {
  constructor(statusCode, message="Something went wrong", error=[],stackTrace="") {
    super(message);
    this.statusCode = statusCode;
    this.data = null;
    this.message = message;
    this.sucess = false;
    this.error = error;
    if(stackTrace){
        this.stackTrace = stackTrace;
    }
    else{
        Error.captureStackTrace(this, this.constructor);
    }
  }
}

export {ApiError};