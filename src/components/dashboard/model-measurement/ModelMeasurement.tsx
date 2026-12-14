"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ActionProp, MeasurementUpdate, modelMeasurementColumns } from "./ModelMeasurementColumns";
import ViewData from "../(tableView)/ViewData";

async function getData(): Promise<
    MeasurementUpdate[] | { error: string; details?: any }
> {
    try {
        const response = await fetch("/api/model-measurement/get-all-measurements");

        if (!response.ok) {
            throw new Error(
                `Failed to fetch measurement updates: ${response.status} - ${response.statusText}`
            );
        }

        const data = await response.json();
        return data.measurements || [];
    } catch (error: any) {
        console.error("Error fetching measurement updates:", error.message);
        return { error: error.message };
    }
}

const ModelMeasurementPage = () => {
    const [data, setData] = useState<MeasurementUpdate[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const result = await getData();
            if ("error" in (result as any)) {
                setError((result as any).error);
            } else {
                setData(result as MeasurementUpdate[]);
            }
            setLoading(false);
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="mt-4 px-4 sm:mt-5 sm:px-5">
                <p className="text-2xl font-semibold text-default sm:text-36">Model Measurement Updates</p>
                <div className="text-center py-10">Loading...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="mt-4 px-4 sm:mt-5 sm:px-5">
                <p className="text-2xl font-semibold text-default sm:text-36">Model Measurement Updates</p>
                <div className="text-center text-red-500 py-10">Error: {error}</div>
                <div className="text-center">
                    <Button onClick={() => window.location.reload()}>Retry</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="mt-4 px-4 sm:mt-5 sm:px-5">
            <p className="text-2xl font-semibold text-default sm:text-36">Model Measurement Updates</p>
            <ViewData
                columns={modelMeasurementColumns}
                data={data}
                actionComponent={ActionProp}
                basePath="/admin/model-measurement/"
            />
        </div>
    );
};

export default ModelMeasurementPage;
