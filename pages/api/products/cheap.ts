import type { NextApiRequest, NextApiResponse } from "next";
import path from "path";
import fs from "fs/promises";

type Product = {
    id: string;
    title: string;
    price: string; // original JSONdan string keladi
};

type ResponseData =
    | { success: true; items: { id: string; title: string; price: number }[]; count: number }
    | { success: false; message: string };

export default async function handler(req: NextApiRequest, res: NextApiResponse<ResponseData>) {
    try {
        const { maxPrice, sort } = req.query;

        const max = Number(maxPrice);
        if (!maxPrice || !Number.isFinite(max) || max <= 0) {
            return res
                .status(400)
                .json({ success: false, message: "maxPrice must be a positive number" });
        }

        const filePath = path.join(process.cwd(), "backend", "data", "products.json");
        const fileData = await fs.readFile(filePath, "utf-8");
        const products: Product[] = JSON.parse(fileData);

        let items = products
            .map((p) => ({
                id: p.id,
                title: p.title,
                price: Number(p.price),
            }))
            .filter((p) => p.price <= max);

        // default sort: desc
        const sortOrder = sort === "asc" ? "asc" : "desc";
        items.sort((a, b) =>
            sortOrder === "asc" ? a.price - b.price : b.price - a.price
        );

        return res.status(200).json({
            success: true,
            items,
            count: items.length,
        });
    } catch (err) {
        console.error(err);
        return res
            .status(500)
            .json({ success: false, message: "Internal server error" });
    }
}

