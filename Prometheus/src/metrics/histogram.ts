import client from "prom-client"
import { NextFunction, Request, Response } from "express";


const histogram = new client.Histogram({
    name : "Time_series_ms" ,
    help : "HTTP Request times in ms" ,
    labelNames : ["method" , "route" , "status_code"],
    buckets : [.1 , 2 , 5 , 15 , 5000]
})


export async function histogramMiddleware(req : Request ,  res : Response , next : NextFunction) {
    const startTime = Date.now()

    res.on('finish' , ()=>{
        const endTime =  Date.now() ;

        histogram.observe({
            method : req.method , 
            route : req.route ,
            status_code : req.statusCode 
        }, endTime - startTime )
    })

    next()
}