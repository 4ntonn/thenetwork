import { describe, expect, test } from "vitest";
import { participationCommand } from "../service/participation-controls.ts";

describe("participationCommand wanting phrases", () => {
  test("each phrase reads like enable for two categories", () => {
    expect(participationCommand("enable dating suggestions")).toEqual({ kind: "category", category: "romance", enable: true });
    expect(participationCommand("pattering with dating suggestions")).toEqual({ kind: "category", category: "romance", enable: true });
    expect(participationCommand("pattering with work offers")).toEqual({ kind: "category", category: "professional", enable: true });
    expect(participationCommand("drumming with dating suggestions")).toEqual({ kind: "category", category: "romance", enable: true });
    expect(participationCommand("drumming with work offers")).toEqual({ kind: "category", category: "professional", enable: true });
    expect(participationCommand("rustling with dating suggestions")).toEqual({ kind: "category", category: "romance", enable: true });
    expect(participationCommand("rustling with work offers")).toEqual({ kind: "category", category: "professional", enable: true });
    expect(participationCommand("meandering with dating suggestions")).toEqual({ kind: "category", category: "romance", enable: true });
    expect(participationCommand("meandering with work offers")).toEqual({ kind: "category", category: "professional", enable: true });
    expect(participationCommand("wandering with dating suggestions")).toEqual({ kind: "category", category: "romance", enable: true });
    expect(participationCommand("wandering with work offers")).toEqual({ kind: "category", category: "professional", enable: true });
  });

  test("a wanting phrase without a category opens nothing", () => {
    expect(participationCommand("pattering with my photos")).toBeUndefined();
    expect(participationCommand("drumming with my photos")).toBeUndefined();
    expect(participationCommand("rustling with my photos")).toBeUndefined();
    expect(participationCommand("meandering with my photos")).toBeUndefined();
    expect(participationCommand("wandering with my photos")).toBeUndefined();
  });
});
