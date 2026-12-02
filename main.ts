// Houseplant drama — giving the plant its moment to speak.
import { mkdirSync as makeDir, writeFileSync as putFile } from "node:fs";

const dropZone: string = "/output";
makeDir(dropZone, { recursive: true });

const plantComplaint: string = "You feed the Wi-Fi daily but let me die of thirst in the window \u2014 tell my pot I loved it.";
putFile(`${dropZone}/entry.txt`, plantComplaint);

// Seriously, water your plants.
