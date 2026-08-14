import { useEffect, useState } from "react";

import { getCustomers } from "../admin/services/customerService";

import {
  MIN_SEARCH_LENGTH,
  filterCustomers,
} from "../utils/customerSearch";

export default function useCustomerSearch() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (e) {
      console.log(e);
    }
  }

  function onSearch(text: string) {
    setSearch(text);

    if (text.trim().length < MIN_SEARCH_LENGTH) {
      setFiltered([]);
      setSearched(false);
      return;
    }

    setSearched(true);
    setFiltered(filterCustomers(customers, text));
  }

  return {
    customers,
    filtered,
    searched,
    search,
    onSearch,
    reload: loadCustomers,
  };
}
