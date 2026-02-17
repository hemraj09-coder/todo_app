import connectDB from "@/lib/dbconnect";
import { MongoClient } from "mongodb";

import { NextRequest } from "next/server";

connectDB();

export async function POST(request: NextRequest){
    try {
        const {userId , title} = await request.json();
    } catch (error) {
        
    }
}