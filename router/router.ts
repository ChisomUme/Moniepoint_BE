import express from "express";
import { stepFour, stepOne, stepThree, stepTwo } from "../controller/cotroller";

const router = express.Router();

router.post("/step-one", stepOne);
router.post("/step-two", stepTwo);
router.post("/step-three", stepThree);
router.post("/step-four", stepFour);

export default router;
