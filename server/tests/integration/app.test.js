import {
    test,
    before,
    after
} from "node:test";

import assert from "node:assert/strict";
import { once } from "node:events";

import app from "../../src/app.js";

let server;
let baseURL;

before(async () => {
    server = app.listen(0, "127.0.0.1");

    await once(server, "listening");

    const port = server.address().port;

    baseURL = `http://127.0.0.1:${port}`;
});

after(async () => {
    if (!server?.listening) {
        return;
    }

    await new Promise((resolve, reject) => {
        server.close((error) => {
            if (error) {
                reject(error);
            } else {
                resolve();
            }
        });
    });
});

test("Root route should return 200", async () => {
    const response = await fetch(`${baseURL}/`);

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.equal(body.success, true);
});

test("Health route should return 200", async () => {
    const response = await fetch(
        `${baseURL}/api/v1/health`
    );

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.equal(body.success, true);
    assert.equal(body.data.status, "healthy");
});

test("Unknown route should return 404", async () => {
    const response = await fetch(
        `${baseURL}/api/v1/unknown`
    );

    assert.equal(response.status, 404);

    const body = await response.json();

    assert.equal(body.success, false);
});

test("Readiness should return 503 without database", async () => {
    const response = await fetch(
        `${baseURL}/api/v1/ready`
    );

    assert.equal(response.status, 503);

    const body = await response.json();

    assert.equal(body.success, false);
    assert.equal(body.data.database, "disconnected");
});

test("Security headers should be present", async () => {
    const response = await fetch(`${baseURL}/`);

    assert.equal(
        response.headers.get("x-powered-by"),
        null
    );

    assert.equal(
        response.headers.get("x-content-type-options"),
        "nosniff"
    );

    await response.text();
});