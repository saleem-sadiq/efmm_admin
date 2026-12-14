"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ActionProp, ModelAccount, modelAccountColumns } from "./ModelAccountColumns";
import ViewData from "../(tableView)/ViewData";

async function getData(status?: number): Promise<
  ModelAccount[] | { error: string; details?: any }
> {
  try {
    const url = `/api/model-account/get-all-model-accounts${status ? `?status=${status}` : ""}`;
    const response = await fetch(url);

    if (!response.ok) {
      let errorDetails;
      try {
        errorDetails = await response.json();
      } catch (jsonError) {
        errorDetails = { message: "Failed to parse error details" };
      }
      throw new Error(
        `Failed to fetch models: ${response.status} - ${response.statusText}`
      );
    }

    const data = await response.json();
    return data.models || [];
  } catch (error: any) {
    console.error("Error fetching models:", error.message);
    return { error: error.message };
  }
}

const ModelAccountPage = ({ title = "Model Accounts", filterStatus }: { title?: string, filterStatus?: number }) => {
  const [data, setData] = useState<ModelAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const result = await getData(filterStatus);
      if ("error" in (result as any)) {
        setError((result as any).error);
      } else {
        setData(result as ModelAccount[]);
      }
      setLoading(false);
    };

    fetchData();
  }, [filterStatus]);

  if (loading) {
    return (
      <div className="mt-4 px-4 sm:mt-5 sm:px-5">
        <p className="text-2xl font-semibold text-default sm:text-36">{title}</p>
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-4 px-4 sm:mt-5 sm:px-5">
        <p className="text-2xl font-semibold text-default sm:text-36">{title}</p>
        <div className="text-center text-red-500">Error: {error}</div>
        <div className="text-center mt-4">
          <Button onClick={() => window.location.reload()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 px-4 sm:mt-5 sm:px-5">
      <p className="text-2xl font-semibold text-default sm:text-36">{title}</p>
      <ViewData
        columns={modelAccountColumns}
        data={data}
        actionComponent={filterStatus === 2 ? undefined : ActionProp}
        basePath="/admin/model-account/"
        rowClickable={filterStatus !== 2}
      />

    </div>
  );
};

export default ModelAccountPage;
