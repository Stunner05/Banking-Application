import { Client, Databases, Users, Storage } from "appwrite";
import { appwriteConfig } from "./config";

export function createAppwriteServerClient() {
  const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setKey(process.env.APPWRITE_API_KEY!);

  return {
    databases: new Databases(client),
    users: new Users(client),
    storage: new Storage(client),
  };
}
