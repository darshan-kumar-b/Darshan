import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteRequestSchema } from "@shared/schema";
import { ZodError } from "zod";
import { sendQuoteRequestNotification, sendCustomerConfirmation } from "./email";
import multer from "multer";
import path from "path";
import fs from "fs";

const UPLOADS_DIR = path.join(process.cwd(), "Hello", "public", "uploads");

const productStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(UPLOADS_DIR, "products");
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const solarContentStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(UPLOADS_DIR, "solar-content");
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const uploadProduct = multer({
  storage: productStorage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error("Only image files are allowed"));
  },
});

const uploadSolarContent = multer({
  storage: solarContentStorage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const imageTypes = /jpeg|jpg|png|gif|webp/;
    const videoTypes = /mp4|webm|mov|avi/;
    const ext = path.extname(file.originalname).toLowerCase();
    const isImage = imageTypes.test(ext) || imageTypes.test(file.mimetype);
    const isVideo = videoTypes.test(ext) || file.mimetype.startsWith("video/");
    if (isImage || isVideo) {
      return cb(null, true);
    }
    cb(new Error("Only image and video files are allowed"));
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  app.use("/uploads", (req, res, next) => {
    const uploadsPath = path.join(UPLOADS_DIR);
    require("express").static(uploadsPath)(req, res, next);
  });

  app.post("/api/quote-requests", async (req, res) => {
    try {
      const quoteRequestData = insertQuoteRequestSchema.parse(req.body);
      const quoteRequest = await storage.createQuoteRequest(quoteRequestData);
      
      const emailData = {
        firstName: quoteRequest.firstName,
        lastName: quoteRequest.lastName,
        email: quoteRequest.email,
        phone: quoteRequest.phone || undefined,
        service: quoteRequest.service,
        message: quoteRequest.message || undefined,
        submittedAt: quoteRequest.createdAt.toISOString()
      };

      const adminEmail = process.env.ADMIN_EMAIL || "admin@your-solar-company.com";
      const adminEmailSent = await sendQuoteRequestNotification(adminEmail, emailData);
      const customerEmailSent = await sendCustomerConfirmation(quoteRequest.email, emailData);

      res.status(201).json({
        success: true,
        data: quoteRequest,
        message: "Quote request submitted successfully",
        emailStatus: {
          adminNotification: adminEmailSent,
          customerConfirmation: customerEmailSent
        }
      });
    } catch (error) {
      if (error instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: "Validation failed",
          details: error.errors
        });
      } else {
        console.error("Error creating quote request:", error);
        res.status(500).json({
          success: false,
          error: "Internal server error"
        });
      }
    }
  });

  app.get("/api/quote-requests", async (req, res) => {
    try {
      const quoteRequests = await storage.getQuoteRequests();
      res.json({
        success: true,
        data: quoteRequests
      });
    } catch (error) {
      console.error("Error fetching quote requests:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.get("/api/quote-requests/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const quoteRequest = await storage.getQuoteRequest(id);
      
      if (!quoteRequest) {
        return res.status(404).json({
          success: false,
          error: "Quote request not found"
        });
      }

      res.json({
        success: true,
        data: quoteRequest
      });
    } catch (error) {
      console.error("Error fetching quote request:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.patch("/api/quote-requests/:id/responded", async (req, res) => {
    try {
      const { id } = req.params;
      const { responded } = req.body;
      
      if (typeof responded !== 'boolean') {
        return res.status(400).json({
          success: false,
          error: "responded field must be a boolean"
        });
      }

      const quoteRequest = await storage.updateQuoteRequestResponded(id, responded);
      
      if (!quoteRequest) {
        return res.status(404).json({
          success: false,
          error: "Quote request not found"
        });
      }

      res.json({
        success: true,
        data: quoteRequest
      });
    } catch (error) {
      console.error("Error updating quote request:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json({
        success: true,
        data: products
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.post("/api/products", uploadProduct.single("image") as any, async (req: Request, res: Response) => {
    try {
      const { name, description } = req.body;
      
      if (!name || !description) {
        return res.status(400).json({
          success: false,
          error: "Name and description are required"
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: "Product image is required"
        });
      }

      const imageUrl = `/uploads/products/${req.file.filename}`;
      const product = await storage.createProduct(name, description, imageUrl);

      res.status(201).json({
        success: true,
        data: product
      });
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.put("/api/products/:id", uploadProduct.single("image") as any, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { name, description } = req.body;
      
      if (!name || !description) {
        return res.status(400).json({
          success: false,
          error: "Name and description are required"
        });
      }

      const imageUrl = req.file ? `/uploads/products/${req.file.filename}` : undefined;
      const product = await storage.updateProduct(id, name, description, imageUrl);

      if (!product) {
        return res.status(404).json({
          success: false,
          error: "Product not found"
        });
      }

      res.json({
        success: true,
        data: product
      });
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const result = await storage.deleteProduct(id);

      if (!result) {
        return res.status(404).json({
          success: false,
          error: "Product not found"
        });
      }

      res.json({
        success: true,
        message: "Product deleted successfully"
      });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.get("/api/solar-content", async (req, res) => {
    try {
      const content = await storage.getSolarContent();
      res.json({
        success: true,
        data: content
      });
    } catch (error) {
      console.error("Error fetching solar content:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.post("/api/solar-content", uploadSolarContent.single("media") as any, async (req: Request, res: Response) => {
    try {
      const { title, description } = req.body;
      
      if (!title || !description) {
        return res.status(400).json({
          success: false,
          error: "Title and description are required"
        });
      }

      if (!req.file) {
        return res.status(400).json({
          success: false,
          error: "Media file is required"
        });
      }

      const mediaUrl = `/uploads/solar-content/${req.file.filename}`;
      const isVideo = req.file.mimetype.startsWith("video/");
      const mediaType = isVideo ? "video" : "image";
      
      const content = await storage.createSolarContent(title, description, mediaUrl, mediaType);

      res.status(201).json({
        success: true,
        data: content
      });
    } catch (error) {
      console.error("Error creating solar content:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.put("/api/solar-content/:id", uploadSolarContent.single("media") as any, async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { title, description } = req.body;
      
      if (!title || !description) {
        return res.status(400).json({
          success: false,
          error: "Title and description are required"
        });
      }

      let mediaUrl: string | undefined;
      let mediaType: "image" | "video" | undefined;

      if (req.file) {
        mediaUrl = `/uploads/solar-content/${req.file.filename}`;
        const isVideo = req.file.mimetype.startsWith("video/");
        mediaType = isVideo ? "video" : "image";
      }

      const content = await storage.updateSolarContent(id, title, description, mediaUrl, mediaType);

      if (!content) {
        return res.status(404).json({
          success: false,
          error: "Solar content not found"
        });
      }

      res.json({
        success: true,
        data: content
      });
    } catch (error) {
      console.error("Error updating solar content:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  app.delete("/api/solar-content/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const result = await storage.deleteSolarContent(id);

      if (!result) {
        return res.status(404).json({
          success: false,
          error: "Solar content not found"
        });
      }

      res.json({
        success: true,
        message: "Solar content deleted successfully"
      });
    } catch (error) {
      console.error("Error deleting solar content:", error);
      res.status(500).json({
        success: false,
        error: "Internal server error"
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
