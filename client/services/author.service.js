import grpc from "@grpc/grpc-js";

export class AuthorService {
  constructor(grpcClient) {
    this.client = grpcClient;
  }

  getAllAuthors = async () => {
    const requestParams = {};
    const metadata = new grpc.Metadata();
    metadata.set("tenant-key", "eocean");

    return new Promise((resolve, reject) => {
      this.client.getUser(requestParams, metadata, (error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  };

  findAuthorById = async (id) => {
    const requestParams = { author_id: id };

    return new Promise((resolve, reject) => {
      this.client.findAuthorById(requestParams, (error, data) => {
        if (error) {
          reject(error);
        } else {
          resolve(data);
        }
      });
    });
  };
}
