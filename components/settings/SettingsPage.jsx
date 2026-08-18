"use client";

import { useEffect, useMemo, useState } from "react";

import { useRouter } from "next/navigation";

import { useAuth } from "@/components/AuthProvider";

import {
  getSettings,
  saveSettings,
  resetSettings,
} from "@/lib/settingsStorage";

import { getDepartmentConfig } from "@/lib/interviewConfig";

import SettingsHeader from "./SettingsHeader";
import DepartmentInfo from "./DepartmentInfo";
import SettingsMessage from "./SettingsMessage";
import InterviewPreferences from "./InterviewPreferences";
import InterviewTopics from "./InterviewTopics";
import AccountInformation from "./AccountInformation";
import DataHistory from "./DataHistory";
import SettingsActions from "./SettingsActions";

export default function SettingsPage() {
  const router = useRouter();

  const { user, loading: authLoading } = useAuth();

  const [settings, setSettings] = useState(null);

  const [saved, setSaved] = useState(false);

  const [error, setError] = useState("");

  const department = user?.department || "Engineering";

  const departmentConfig = useMemo(() => {
    return getDepartmentConfig(department);
  }, [department]);

  useEffect(() => {
    if (authLoading) {
      return;
    }

    if (!user) {
      router.push("/login");
      return;
    }

    const savedSettings = getSettings(user.id);

    const validRole = departmentConfig.roles.includes(savedSettings.role)
      ? savedSettings.role
      : departmentConfig.roles[0];

    const validTopics = Array.isArray(savedSettings.topics)
      ? savedSettings.topics.filter((topic) =>
          departmentConfig.topics.includes(topic),
        )
      : [];

    const finalTopics =
      validTopics.length > 0
        ? validTopics
        : departmentConfig.topics.slice(0, 3);

    setSettings({
      ...savedSettings,

      role: validRole,

      topics: finalTopics,

      experience: savedSettings.experience || user.experience || "3 Years",
    });
  }, [user, authLoading, router, departmentConfig]);

  if (authLoading || !settings) {
    return (
      <main className="min-h-screen bg-[#020617] text-white">
        <div className="mx-auto max-w-6xl px-6 py-12">
          <div className="animate-pulse">
            <div className="h-8 w-40 rounded bg-slate-800" />

            <div className="mt-3 h-4 w-96 rounded bg-slate-800" />

            <div className="mt-10 h-80 rounded-2xl bg-slate-900" />
          </div>
        </div>
      </main>
    );
  }

  const updateSetting = (key, value) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
    setError("");
  };

  const toggleTopic = (topic) => {
    setSettings((previous) => {
      const currentTopics = previous.topics || [];

      const exists = currentTopics.includes(topic);

      let nextTopics;

      if (exists) {
        if (currentTopics.length === 1) {
          return previous;
        }

        nextTopics = currentTopics.filter((item) => item !== topic);
      } else {
        nextTopics = [...currentTopics, topic];
      }

      return {
        ...previous,
        topics: nextTopics,
      };
    });

    setSaved(false);
    setError("");
  };

  const handleSave = () => {
    setError("");

    if (!user?.id) {
      setError("User session not found. Please login again.");

      return;
    }

    if (!settings.role) {
      setError("Please select a job role.");

      return;
    }

    if (!settings.topics || settings.topics.length === 0) {
      setError("Please select at least one interview topic.");

      return;
    }

    const success = saveSettings(settings, user.id);

    if (!success) {
      setError("Unable to save settings. Please try again.");

      return;
    }

    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const handleReset = () => {
    setError("");

    if (!user?.id) {
      setError("User session not found. Please login again.");

      return;
    }

    const defaults = resetSettings(user.id);

    const role = departmentConfig.roles.includes(defaults.role)
      ? defaults.role
      : departmentConfig.roles[0];

    const topics = departmentConfig.topics.slice(0, 3);

    setSettings({
      ...defaults,

      role,

      topics,

      experience: user.experience || defaults.experience || "3 Years",
    });

    setSaved(false);
  };

  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <div className="mx-auto px-10 py-10">
        <SettingsHeader onSave={handleSave} />

        <DepartmentInfo departmentConfig={departmentConfig} />

        <SettingsMessage error={error} saved={saved} />

        <InterviewPreferences
          settings={settings}
          departmentConfig={departmentConfig}
          updateSetting={updateSetting}
        />

        <InterviewTopics
          settings={settings}
          departmentConfig={departmentConfig}
          toggleTopic={toggleTopic}
        />

        <AccountInformation
          user={user}
          settings={settings}
          departmentConfig={departmentConfig}
        />

        <DataHistory onReset={handleReset} />

        <SettingsActions onReset={handleReset} onSave={handleSave} />
      </div>
    </main>
  );
}
