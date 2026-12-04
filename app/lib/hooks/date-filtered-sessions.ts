import { useState, useEffect } from 'react';
import sortBy from 'lodash/sortBy';
import { DateTime } from 'luxon';
import { type LivePresentation, type LivePodcast } from '../../interfaces/event';

export const useFilteredSessions = (
  liveSessions: (LivePresentation | LivePodcast)[],
  past: boolean,
  startEmpty: boolean = false,
) => {
  const [filteredSessions, setFilteredSessions] = useState(startEmpty ? [] : liveSessions);

  useEffect(() => {
    setFilteredSessions(
      sortBy(
        liveSessions.filter(({ date, time }) => {
          const inPast = DateTime.fromISO(time ? `${date}T${time}` : date) < DateTime.now();
          return past ? inPast : !inPast;
        }),
        [({ date, time }) => DateTime.fromISO(time ? `${date}T${time}` : date)],
      ),
    );
  }, []);

  return [...filteredSessions];
};

export const useCompletedSessions = (
  liveSessions: (LivePresentation | LivePodcast)[],
  startEmpty: boolean = false,
) => {
  return useFilteredSessions(liveSessions, true, startEmpty);
};

export const useLatestSession = (
  liveSessions: (LivePresentation | LivePodcast)[],
  startEmpty: boolean = false,
) => {
  return useCompletedSessions(liveSessions, startEmpty).slice(-1)[0];
};

export const useNextSessions = (
  liveSessions: (LivePresentation | LivePodcast)[],
  startEmpty: boolean = false,
) => {
  return useFilteredSessions(liveSessions, false, startEmpty);
};
