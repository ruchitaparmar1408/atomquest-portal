import { isDevMode } from './devMode';
import * as devStore from './devStore';
import * as liveFirestore from './firestore.live';

const api = isDevMode() ? devStore : liveFirestore;

export const COLLECTIONS = api.COLLECTIONS;

export const getDocument = api.getDocument;
export const getCollection = api.getCollection;
export const createDocument = api.createDocument;
export const updateDocument = api.updateDocument;
export const deleteDocument = api.deleteDocument;

export const collection = liveFirestore.collection;
export const doc = liveFirestore.doc;
export const query = liveFirestore.query;
export const where = liveFirestore.where;
export const orderBy = liveFirestore.orderBy;
export const serverTimestamp = liveFirestore.serverTimestamp;
