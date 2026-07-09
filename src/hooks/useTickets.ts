import { useEffect, useState } from "react";

import {
  getTickets,
} from "../services/supportService";

export default function useTickets(
  customerId: string
) {

  const [tickets, setTickets] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    load();

  }, [customerId]);

  async function load() {

    const data =
      await getTickets(customerId);

    setTickets(data);

    setLoading(false);

  }

  return {

    tickets,

    loading,

    refresh: load,

  };

}