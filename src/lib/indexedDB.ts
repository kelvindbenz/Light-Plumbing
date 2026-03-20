import { openDB, IDBPDatabase } from 'idb';

const DB_NAME = 'PlumbingAppDB';
const STORE_BOOKINGS = 'bookings';
const STORE_MESSAGES = 'messages';
const VERSION = 1;

export interface BookingData {
  id?: number;
  serviceType: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
  status: string;
  createdAt: number;
}

export interface MessageData {
  id?: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: number;
}

let dbPromise: Promise<IDBPDatabase>;

const initDB = () => {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(STORE_BOOKINGS)) {
          db.createObjectStore(STORE_BOOKINGS, { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains(STORE_MESSAGES)) {
          db.createObjectStore(STORE_MESSAGES, { keyPath: 'id', autoIncrement: true });
        }
      },
    });
  }
  return dbPromise;
};

export const saveBookingLocal = async (booking: Omit<BookingData, 'id'>) => {
  const db = await initDB();
  return db.add(STORE_BOOKINGS, booking);
};

export const saveMessageLocal = async (message: Omit<MessageData, 'id'>) => {
  const db = await initDB();
  return db.add(STORE_MESSAGES, message);
};

export const getAllBookingsLocal = async (): Promise<BookingData[]> => {
  const db = await initDB();
  return db.getAll(STORE_BOOKINGS);
};

export const getAllMessagesLocal = async (): Promise<MessageData[]> => {
  const db = await initDB();
  return db.getAll(STORE_MESSAGES);
};

export const deleteBookingLocal = async (id: number) => {
  const db = await initDB();
  return db.delete(STORE_BOOKINGS, id);
};

export const deleteMessageLocal = async (id: number) => {
  const db = await initDB();
  return db.delete(STORE_MESSAGES, id);
};
