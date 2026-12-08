import type { Request } from 'express';
import { UAParser } from 'ua-parser-js';

export interface IDeviceInfo {
    ua: string | null;
    browserName: string | null;
    browserVersion: string | null;
    browserMajor: string | null;
    browserType: string | null;
    cpuArchitecture: string | null;
    deviceType: string | null;
    deviceModel: string | null;
    deviceVendor: string | null;
    engineName: string | null;
    engineVersion: string | null;
    osName: string | null;
    osVersion: string | null;
}

export const getDeviceInfo = (req: Request): IDeviceInfo => {
    const uaString = req.headers['user-agent'] ?? null;
    const parser = new UAParser(uaString ?? '');
    const result = parser.getResult();

    return {
        ua: result.ua ?? null,
        browserName: result.browser.name ?? null,
        browserVersion: result.browser.version ?? null,
        browserMajor: result.browser.major ?? null,
        browserType: result.browser.type ?? null,
        cpuArchitecture: result.cpu.architecture ?? null,
        deviceType: result.device.type ?? null,
        deviceModel: result.device.model ?? null,
        deviceVendor: result.device.vendor ?? null,
        engineName: result.engine.name ?? null,
        engineVersion: result.engine.version ?? null,
        osName: result.os.name ?? null,
        osVersion: result.os.version ?? null,
    };
};