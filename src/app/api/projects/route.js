import { databaseCollections, dbConnect } from "../../../lib/dbConnect";

export async function GET() {
  try {
    const projectCollections = dbConnect(
      databaseCollections.projectCollections
    );
    const projects = await projectCollections.find().toArray();

    // Convert ObjectId to string so it's valid JSON
    const cleanData = projects.map((project) => ({
      ...project,
      _id: project._id.toString(),
    }));

    return Response.json(cleanData, { status: 200 });
  } catch (error) {
    return Response.json(
      { sucess: false, message: error.message },
      { status: 500 }
    );
  }
}
