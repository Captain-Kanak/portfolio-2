import { databaseCollections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
  try {
    const { id } = await params;
    // connect to projectCollections
    const projectCollections = dbConnect(
      databaseCollections.projectCollections
    );
    // filter by id
    const filter = { _id: new ObjectId(id) };
    // get single project by id from projectCollections
    const project = await projectCollections.findOne(filter);

    return Response.json(project);
  } catch (error) {
    return Response.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}
