import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// A Convex query function
export const getAllOpenTasks = query({
  args: {},
  handler: async (ctx) => {
    // Query the database to get all items that are not completed
    return await ctx.db.query("tasks").collect();

    // const tasks = await ctx.db
    //   .query("tasks")
    //   .withIndex("by_completed", (q) => q.eq("isCompleted", true))
    //   .collect();
    // return tasks;
  },
});

// A Convex mutation function
export const setTaskCompleted = mutation({
  args: { taskId: v.id("tasks"), isCompleted: v.boolean() },
  handler: async (ctx, { taskId, isCompleted }) => {
    // Update the database using TypeScript
    await ctx.db.patch("tasks", taskId, { isCompleted });
  },
});

// A Convex mutation function
export const createTask = mutation({
  args: { text: v.string() },
  handler: async (ctx, { text }) => {
    // Insert a new task into the database
    await ctx.db.insert("tasks", { text, isCompleted: false });
  },
});