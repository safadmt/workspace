import { Schema, model, Types } from 'mongoose';
import { getDate, getTime } from '#helper/index';

export const SESSION_DEVICE_TYPES = ['web', 'mobile', 'desktop', 'crm'] as const;
export type SessionDeviceType = (typeof SESSION_DEVICE_TYPES)[number];


export interface ISession {
    user: Types.ObjectId;
    tokenHash: string;
    ipAddress?: string;
    userAgent?: string;
    deviceId : string
    deviceName?: string;
    deviceType?: SessionDeviceType;
    browserName?: string | null;
    browserVersion?: string | null;
    browserMajor?: string | null;
    browserType?: string | null;
    cpuArchitecture?: string | null;
    parsedDeviceType?: string | null;
    deviceModel?: string | null;
    deviceVendor?: string | null;
    engineName?: string | null;
    engineVersion?: string | null;
    osName?: string | null;
    osVersion?: string | null;
    location?: {
        country?: string;
        city?: string;
    };
    
    createdAt?: Date;
    updatedAt?: Date;
    date?: string;
    time?: string;
}

const schema = new Schema<ISession>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        tokenHash: {
            type: String,
            required: true,
            unique: true,
            select: false,
        },
        deviceId: String,
        ipAddress: { type: String, trim: true },
        userAgent: { type: String, trim: true },
        deviceName: { type: String, trim: true },
        deviceType: { type: String, enum: SESSION_DEVICE_TYPES, default: 'web' },
        browserName: { type: String, trim: true, default: null },
        browserVersion: { type: String, trim: true, default: null },
        browserMajor: { type: String, trim: true, default: null },
        browserType: { type: String, trim: true, default: null },
        cpuArchitecture: { type: String, trim: true, default: null },
        parsedDeviceType: { type: String, trim: true, default: null },
        deviceModel: { type: String, trim: true, default: null },
        deviceVendor: { type: String, trim: true, default: null },
        engineName: { type: String, trim: true, default: null },
        engineVersion: { type: String, trim: true, default: null },
        osName: { type: String, trim: true, default: null },
        osVersion: { type: String, trim: true, default: null },
        location: {
            country: { type: String, trim: true },
            city: { type: String, trim: true },
        },
        
        date: { type: String, default: () => getDate() },
        time: { type: String, default: () => getTime() },
    },
    { timestamps: true }
);

const Session = model<ISession>('UserSession', schema);
export default Session;