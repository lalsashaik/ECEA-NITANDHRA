import { useEffect, useState } from 'react';
import {
  subscribeAssociationDirectory,
  subscribeHeraldTeam,
  subscribeNotifications,
  subscribeToNode,
  type PublicNodesMap,
} from '@/services/firebase/publicService';
import type {
  AssociationMember,
  HeraldMemberRaw,
  NotificationItem,
} from '@/types/ecea';

export function useRtdbList<K extends keyof PublicNodesMap>(node: K) {
  const [data, setData] = useState<PublicNodesMap[K][]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const unsub = subscribeToNode<PublicNodesMap[K]>(
      node,
      (items) => {
        setData(items);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, [node]);

  return { data, loading, error };
}

export function useNotifications() {
  const [data, setData] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeNotifications(
      (items) => {
        setData(items);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, []);

  return { data, loading, error };
}

export function useAssociationDirectory() {
  const [data, setData] = useState<{
    secretaries: AssociationMember[];
    jointSecretaries: AssociationMember[];
    coordinators: AssociationMember[];
    executives: AssociationMember[];
  }>({
    secretaries: [],
    jointSecretaries: [],
    coordinators: [],
    executives: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeAssociationDirectory(
      (members) => {
        setData(members);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, []);

  return { data, loading, error };
}

export function useHeraldTeam() {
  const [data, setData] = useState<{
    faculty: HeraldMemberRaw[];
    students: HeraldMemberRaw[];
  }>({ faculty: [], students: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeHeraldTeam(
      (team) => {
        setData(team);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return () => unsub();
  }, []);

  return { data, loading, error };
}
