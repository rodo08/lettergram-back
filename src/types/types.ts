import type { Request } from "express";

export interface Username {
  username: string;
}

export interface UserCredentials {
  username: string;
  password: string;
}

export interface RegisterData extends UserCredentials {
  username: string;
  password: string;
  email: string;
}

export interface CustomRequest extends Request {
  userId: string;
}

export interface LetterStructure {
  title: string;
  description: string;
  image: string;
  location: string;
}

export interface LetterCustomRequest extends Request {
  params: {
    letterId: string;
  };
}
