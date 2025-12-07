import { type User, type InsertUser, type QuoteRequest, type InsertQuoteRequest, type Product, type SolarContent } from "@shared/schema";
import { randomUUID } from "crypto";
import * as fs from "fs";
import * as path from "path";

const DATA_DIR = path.join(process.cwd(), "Hello", "server", "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SOLAR_CONTENT_FILE = path.join(DATA_DIR, "solar-content.json");
const QUOTE_REQUESTS_FILE = path.join(DATA_DIR, "quote-requests.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadJSON<T>(filePath: string, defaultValue: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error(`Error loading ${filePath}:`, error);
  }
  return defaultValue;
}

function saveJSON<T>(filePath: string, data: T): void {
  try {
    ensureDataDir();
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error(`Error saving ${filePath}:`, error);
  }
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createQuoteRequest(request: InsertQuoteRequest): Promise<QuoteRequest>;
  getQuoteRequests(): Promise<QuoteRequest[]>;
  getQuoteRequest(id: string): Promise<QuoteRequest | undefined>;
  updateQuoteRequestResponded(id: string, responded: boolean): Promise<QuoteRequest | undefined>;
  getProducts(): Promise<Product[]>;
  createProduct(name: string, description: string, imageUrl: string): Promise<Product>;
  updateProduct(id: string, name: string, description: string, imageUrl?: string): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  getSolarContent(): Promise<SolarContent[]>;
  createSolarContent(title: string, description: string, mediaUrl: string, mediaType: 'image' | 'video'): Promise<SolarContent>;
  updateSolarContent(id: string, title: string, description: string, mediaUrl?: string, mediaType?: 'image' | 'video'): Promise<SolarContent | undefined>;
  deleteSolarContent(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private quoteRequests: Map<string, QuoteRequest>;
  private products: Map<string, Product>;
  private solarContent: Map<string, SolarContent>;

  constructor() {
    this.users = new Map();
    this.quoteRequests = new Map();
    this.products = new Map();
    this.solarContent = new Map();
    this.loadFromDisk();
  }

  private loadFromDisk() {
    ensureDataDir();
    
    const quoteRequestsData = loadJSON<any[]>(QUOTE_REQUESTS_FILE, []);
    quoteRequestsData.forEach((qr: any) => {
      qr.createdAt = new Date(qr.createdAt);
      this.quoteRequests.set(qr.id, qr);
    });

    const productsData = loadJSON<any[]>(PRODUCTS_FILE, []);
    productsData.forEach((p: any) => {
      p.createdAt = new Date(p.createdAt);
      this.products.set(p.id, p);
    });

    const solarContentData = loadJSON<any[]>(SOLAR_CONTENT_FILE, []);
    solarContentData.forEach((sc: any) => {
      sc.createdAt = new Date(sc.createdAt);
      this.solarContent.set(sc.id, sc);
    });
  }

  private saveQuoteRequests() {
    saveJSON(QUOTE_REQUESTS_FILE, Array.from(this.quoteRequests.values()));
  }

  private saveProducts() {
    saveJSON(PRODUCTS_FILE, Array.from(this.products.values()));
  }

  private saveSolarContent() {
    saveJSON(SOLAR_CONTENT_FILE, Array.from(this.solarContent.values()));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createQuoteRequest(insertQuoteRequest: InsertQuoteRequest): Promise<QuoteRequest> {
    const id = randomUUID();
    const quoteRequest: QuoteRequest = {
      ...insertQuoteRequest,
      id,
      message: insertQuoteRequest.message || null,
      phone: insertQuoteRequest.phone || null,
      responded: false,
      createdAt: new Date(),
    };
    this.quoteRequests.set(id, quoteRequest);
    this.saveQuoteRequests();
    return quoteRequest;
  }

  async getQuoteRequests(): Promise<QuoteRequest[]> {
    return Array.from(this.quoteRequests.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getQuoteRequest(id: string): Promise<QuoteRequest | undefined> {
    return this.quoteRequests.get(id);
  }

  async updateQuoteRequestResponded(id: string, responded: boolean): Promise<QuoteRequest | undefined> {
    const quoteRequest = this.quoteRequests.get(id);
    if (quoteRequest) {
      quoteRequest.responded = responded;
      this.quoteRequests.set(id, quoteRequest);
      this.saveQuoteRequests();
      return quoteRequest;
    }
    return undefined;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createProduct(name: string, description: string, imageUrl: string): Promise<Product> {
    const id = randomUUID();
    const product: Product = {
      id,
      name,
      description,
      imageUrl,
      createdAt: new Date(),
    };
    this.products.set(id, product);
    this.saveProducts();
    return product;
  }

  async updateProduct(id: string, name: string, description: string, imageUrl?: string): Promise<Product | undefined> {
    const product = this.products.get(id);
    if (product) {
      product.name = name;
      product.description = description;
      if (imageUrl) {
        product.imageUrl = imageUrl;
      }
      this.products.set(id, product);
      this.saveProducts();
      return product;
    }
    return undefined;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = this.products.delete(id);
    if (result) {
      this.saveProducts();
    }
    return result;
  }

  async getSolarContent(): Promise<SolarContent[]> {
    return Array.from(this.solarContent.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async createSolarContent(title: string, description: string, mediaUrl: string, mediaType: 'image' | 'video'): Promise<SolarContent> {
    const id = randomUUID();
    const content: SolarContent = {
      id,
      title,
      description,
      mediaUrl,
      mediaType,
      createdAt: new Date(),
    };
    this.solarContent.set(id, content);
    this.saveSolarContent();
    return content;
  }

  async updateSolarContent(id: string, title: string, description: string, mediaUrl?: string, mediaType?: 'image' | 'video'): Promise<SolarContent | undefined> {
    const content = this.solarContent.get(id);
    if (content) {
      content.title = title;
      content.description = description;
      if (mediaUrl) {
        content.mediaUrl = mediaUrl;
      }
      if (mediaType) {
        content.mediaType = mediaType;
      }
      this.solarContent.set(id, content);
      this.saveSolarContent();
      return content;
    }
    return undefined;
  }

  async deleteSolarContent(id: string): Promise<boolean> {
    const result = this.solarContent.delete(id);
    if (result) {
      this.saveSolarContent();
    }
    return result;
  }
}

export const storage = new MemStorage();
