import { useEffect, useState } from 'react';
import api, { errMsg } from '../services/api';
export default function useFetch(url) {
  const [data, setData] = useState(null), [loading, setLoading] = useState(true), [error, setError] = useState('');
  useEffect(() => {
    setLoading(true);
    api.get(url).then((r) => setData(r.data)).catch((e) => setError(errMsg(e))).finally(() => setLoading(false));
  }, [url]);
  return { data, setData, loading, error };
}
