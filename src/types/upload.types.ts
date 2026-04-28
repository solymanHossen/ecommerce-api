import type { Request } from "express"
import type { Multer } from "multer"
export interface UploadedFile {
    fieldname: string
    originalname: string
    encoding: string
    mimetype: string
    path: string
    size: number
    filename: string
}

export interface CloudinaryUploadResult {
    _id?: any;
    url: string | undefined;
    publicId: string | undefined;
}

export interface UploadOptions {
    folder?: string
    formats?: string[]
    maxSize?: number // in bytes
    transformation?: any[]
}

export interface UploadField {
    name: string
    maxCount: number
}

export interface RequestWithFile<
    P = Record<string, string>,
    ResBody = any,
    ReqBody = any,
    ReqQuery = any,
    Locals extends Record<string, any> = Record<string, any>
> extends Request<P, ResBody, ReqBody, ReqQuery, Locals> {
    file?: Express.Multer.File
    files?: Express.Multer.File[] | { [fieldname: string]: Express.Multer.File[] }
}