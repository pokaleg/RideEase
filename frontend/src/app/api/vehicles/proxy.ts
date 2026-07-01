// src/app/dashboard/admin/api/vehicles/proxy.ts
import { NextApiRequest, NextApiResponse } from "next";
import axios from "axios";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { method, body, headers } = req;
  const backendUrl = `http://localhost:8080/api/v1/admin/vehicles/add`;

  try {
    const response = await axios({
      method: method,
      url: backendUrl,
      data: body,
      headers: {
        Authorization: headers.authorization || "",
        "Content-Type": "application/json",
      },
    });

    res.status(response.status).json(response.data);
  } catch (error) {
    res.status(500).json({ message: "Failed to process the request" });
  }
}
