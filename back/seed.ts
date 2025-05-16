
import Review from "./models/review"; 
import { faker } from "@faker-js/faker";
import connectDB from "./utils/dbConnection";

async function seedUsers(count = 10) {
  try {
  await connectDB();

    const users = Array.from({ length: count },() => ({
       customer: "6825edebb9ca05b4fe3fa7be",
        product:"6825f1caffbf568cc6c6e747",
        rating: faker.number.int({ min: 1, max: 5 }),
        comment:faker.lorem.sentence()
      }));

   
    await Review.insertMany(users);

    console.log(`✅ Seeded ${count} users successfully!`);
  } catch (error) {
    console.error("❌ Error seeding users:", error);
  } finally {
    
  }
}

seedUsers();
