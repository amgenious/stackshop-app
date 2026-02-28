import { Client, Account, Databases } from "appwrite";

const client = new Client()
    .setEndpoint("https://fra.cloud.appwrite.io/v1")
    .setProject("69a30cfc001fd071f036");

const account = new Account(client);
const databases = new Databases(client);

export { client, account, databases };
