"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.guageCount = void 0;
const prom_client_1 = __importDefault(require("prom-client"));
// Create a counter metric
const guage = new prom_client_1.default.Gauge({
    name: 'total_active_requests',
    help: 'Number of active requests',
    labelNames: ['method', 'route']
});
const guageCount = (req, res, next) => {
    guage.inc({
        method: req.method,
        route: req.route ? req.route.path : req.path
    });
    res.on('finish', () => {
        setTimeout(() => {
            guage.dec({
                method: req.method,
                route: req.route ? req.route.path : req.path
            });
        }, 50000);
    });
    next();
};
exports.guageCount = guageCount;
