import { test, expect } from "@playwright/test";
import { detectIntent, respond } from "../../src/components/ai/receptionist";

test("detects English intents", () => {
  expect(detectIntent("I need an estimate for a kitchen")).toBe("estimate");
  expect(detectIntent("Can I book a site visit?")).toBe("booking");
  expect(detectIntent("This is an emergency, we have a leak")).toBe("emergency");
  expect(detectIntent("What are your hours?")).toBe("hours");
});

test("detects Spanish keyword intents and replies in Spanish", () => {
  expect(detectIntent("presupuesto")).toBe("estimate");
  expect(detectIntent("Quiero una cita")).toBe("booking");
  expect(detectIntent("emergencia en la cocina")).toBe("emergency");
  expect(detectIntent("¿Cuál es el horario?")).toBe("hours");
  const r = respond("presupuesto", "es");
  expect(r.intent).toBe("estimate");
  expect(r.text).toMatch(/presupuesto/i);
  expect(r.chips.length).toBeGreaterThan(0);
});

test("detects Chinese keyword intents and replies in Chinese", () => {
  expect(detectIntent("我想要报价")).toBe("estimate");
  expect(detectIntent("请帮我预约")).toBe("booking");
  expect(detectIntent("这是紧急情况")).toBe("emergency");
  expect(detectIntent("营业时间是什么")).toBe("hours");
  const r = respond("报价", "zh");
  expect(r.intent).toBe("estimate");
  expect(r.text).toMatch(/报价/);
});
