import client from "prom-client"
import { NextFunction, Request, Response } from "express";

// Create a counter metric
const guage = new client.Gauge({
    name: 'total_active_requests',
    help: 'Number of active requests',
    labelNames: ['method', 'route']
});


export const guageCount = (req: Request, res: Response, next: NextFunction) => {

    guage.inc({
        method : req.method,
        route : req.route ? req.route.path : req.path
    })

    res.on('finish', () => {
        setTimeout(()=>{
        guage.dec({
            method: req.method,
            route: req.route ? req.route.path : req.path
        });
        },  50000)

    });

    next();
};