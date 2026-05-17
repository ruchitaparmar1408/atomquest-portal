import { isDevMode } from './devMode';
import * as devAuth from './devAuth';
import * as liveAuth from './auth.live';

const api = isDevMode() ? devAuth : liveAuth;

export const login = api.login;
export const register = api.register;
export const logout = api.logout;
export const subscribeToAuth = api.subscribeToAuth;
