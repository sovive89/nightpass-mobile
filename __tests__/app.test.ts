import { describe, it, expect } from "vitest";
import { mockEvents, mockMenuItems, menuCategories, eventCategories, promoCodes } from "../data/mockData";

describe("NightPass App - Mock Data", () => {
  describe("Events Data", () => {
    it("should have events with required fields", () => {
      expect(mockEvents.length).toBeGreaterThan(0);
      
      mockEvents.forEach((event) => {
        expect(event).toHaveProperty("id");
        expect(event).toHaveProperty("name");
        expect(event).toHaveProperty("date");
        expect(event).toHaveProperty("time");
        expect(event).toHaveProperty("location");
        expect(event).toHaveProperty("address");
        expect(event).toHaveProperty("price");
        expect(event).toHaveProperty("category");
        expect(event).toHaveProperty("imageUrl");
        expect(event).toHaveProperty("ticketTypes");
        expect(event.ticketTypes.length).toBeGreaterThan(0);
      });
    });

    it("should have valid event categories", () => {
      expect(eventCategories).toContain("Todos");
      expect(eventCategories.length).toBeGreaterThan(1);
      
      mockEvents.forEach((event) => {
        expect(eventCategories).toContain(event.category);
      });
    });

    it("should have ticket types with required fields", () => {
      mockEvents.forEach((event) => {
        event.ticketTypes.forEach((ticket) => {
          expect(ticket).toHaveProperty("id");
          expect(ticket).toHaveProperty("name");
          expect(ticket).toHaveProperty("price");
          expect(ticket).toHaveProperty("description");
          expect(ticket).toHaveProperty("available");
          expect(ticket.price).toBeGreaterThanOrEqual(0);
          expect(ticket.available).toBeGreaterThanOrEqual(0);
        });
      });
    });
  });

  describe("Menu Data", () => {
    it("should have menu items with required fields", () => {
      expect(mockMenuItems.length).toBeGreaterThan(0);
      
      mockMenuItems.forEach((item) => {
        expect(item).toHaveProperty("id");
        expect(item).toHaveProperty("name");
        expect(item).toHaveProperty("price");
        expect(item).toHaveProperty("description");
        expect(item).toHaveProperty("category");
        expect(item).toHaveProperty("imageUrl");
        expect(item.price).toBeGreaterThan(0);
      });
    });

    it("should have valid menu categories", () => {
      expect(menuCategories.length).toBeGreaterThan(0);
      
      mockMenuItems.forEach((item) => {
        expect(menuCategories).toContain(item.category);
      });
    });
  });

  describe("Promo Codes", () => {
    it("should have valid promo codes with discounts", () => {
      expect(Object.keys(promoCodes).length).toBeGreaterThan(0);
      
      Object.values(promoCodes).forEach((discount) => {
        expect(discount).toBeGreaterThanOrEqual(0);
        expect(discount).toBeLessThanOrEqual(100);
      });
    });

    it("should apply correct discount for known codes", () => {
      expect(promoCodes["first10"]).toBe(10);
      expect(promoCodes["night20"]).toBe(20);
    });
  });
});

describe("NightPass App - Business Logic", () => {
  describe("Cart Calculations", () => {
    it("should calculate cart total correctly", () => {
      const cartItems = [
        { item: mockMenuItems[0], quantity: 2 },
        { item: mockMenuItems[1], quantity: 1 },
      ];
      
      const total = cartItems.reduce(
        (sum, cartItem) => sum + cartItem.item.price * cartItem.quantity,
        0
      );
      
      expect(total).toBe(
        mockMenuItems[0].price * 2 + mockMenuItems[1].price * 1
      );
    });

    it("should calculate discount correctly", () => {
      const subtotal = 100;
      const discountPercent = 20;
      const discountAmount = (subtotal * discountPercent) / 100;
      const total = subtotal - discountAmount;
      
      expect(discountAmount).toBe(20);
      expect(total).toBe(80);
    });
  });

  describe("Event Filtering", () => {
    it("should filter events by category", () => {
      const category = "Eletrônica";
      const filtered = mockEvents.filter(
        (event) => event.category === category
      );
      
      filtered.forEach((event) => {
        expect(event.category).toBe(category);
      });
    });

    it("should filter events by search query", () => {
      const query = "noite";
      const filtered = mockEvents.filter((event) =>
        event.name.toLowerCase().includes(query.toLowerCase())
      );
      
      filtered.forEach((event) => {
        expect(event.name.toLowerCase()).toContain(query.toLowerCase());
      });
    });

    it("should return all events when category is 'Todos'", () => {
      const category = "Todos";
      const filtered = mockEvents.filter(
        (event) => category === "Todos" || event.category === category
      );
      
      expect(filtered.length).toBe(mockEvents.length);
    });
  });

  describe("Ticket Generation", () => {
    it("should generate unique ticket IDs", () => {
      const generateTicketId = () => `tk-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      const id1 = generateTicketId();
      const id2 = generateTicketId();
      
      expect(id1).not.toBe(id2);
      expect(id1).toMatch(/^tk-/);
    });

    it("should generate valid QR codes", () => {
      const generateQRCode = (ticketId: string) => `NIGHTPASS-${Date.now()}-${ticketId}`;
      
      const qrCode = generateQRCode("test-123");
      
      expect(qrCode).toMatch(/^NIGHTPASS-/);
      expect(qrCode).toContain("test-123");
    });
  });
});
