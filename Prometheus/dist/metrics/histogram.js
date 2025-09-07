"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.histogramMiddleware = histogramMiddleware;
const prom_client_1 = __importDefault(require("prom-client"));
const histogram = new prom_client_1.default.Histogram({
    name: "Time_series_ms",
    help: "HTTP Request times in ms",
    labelNames: ["method", "route", "status_code"],
    buckets: [.1, 2, 5, 15, 5000]
});
function histogramMiddleware(req, res, next) {
    return __awaiter(this, void 0, void 0, function* () {
        const startTime = Date.now();
        res.on('finish', () => {
            const endTime = Date.now();
            histogram.observe({
                method: req.method,
                route: req.route,
                status_code: req.statusCode
            }, endTime - startTime);
        });
        next();
    });
}
