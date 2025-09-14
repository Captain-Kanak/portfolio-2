import { databaseCollections, dbConnect } from "../../../lib/dbConnect";

export async function GET() {
  try {
    // connect to projectCollections
    const projectCollections = dbConnect(
      databaseCollections.projectCollections
    );
    // get projects from projectCollections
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

export async function POST(req) {
  try {
    // get project from req.json()
    const project = await req.json();
    // connect to projectCollections
    const projectCollections = dbConnect(
      databaseCollections.projectCollections
    );
    // insert project to projectCollections
    const result = await projectCollections.insertOne(project);

    return Response.json(
      {
        acknowledged: result.acknowledged,
        insertedId: result.insertedId.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    return Response.json(
      { sucess: false, message: error.message },
      { status: 500 }
    );
  }
}
