import { Router } from "express";

const router = Router();

router.get("/", (req, res) => {
  try {
    res.status(200).json({ message: "Server is Running" });
  } catch (err) {
    res.status(404).json({ message: "Server Not Running" });
  }
});

export const mainRouter: Router = router;
