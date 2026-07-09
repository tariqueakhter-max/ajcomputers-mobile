import { useEffect, useState } from "react";

import {
  getCustomer,
} from "../services/customerService";

export default function useCustomer(
  customerId: string
) {

  const [customer, setCustomer] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    load();

  }, [customerId]);

  async function load() {

    const data =
      await getCustomer(customerId);

    setCustomer(data);

    setLoading(false);

  }

  return {

    customer,

    loading,

    refresh: load,

  };

}