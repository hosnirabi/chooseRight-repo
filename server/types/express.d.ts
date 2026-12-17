declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: "teacher" | "student" };
    }
  }
}

export {};