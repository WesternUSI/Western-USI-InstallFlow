import { type Href, useRouter } from "expo-router";
import { ActivityIndicator, Text, View } from "react-native";

import { ListCard, WhsHeader, WhsScreen } from "@/components/whs/whs-ui";
import { type EquipmentCheckItem, equipmentUrgency, useEquipmentChecks } from "@/hooks/use-equipment-checks";
import { formatIsoDate } from "@/lib/whs-format";

function SectionTitle({ children }: { children: string }) {
  return <Text className="text-[16px] font-bold text-[#0f172a]">{children}</Text>;
}

/** The height and safety equipment checks assigned to the worker (decision AD49). */
export default function EquipmentChecksScreen() {
  const router = useRouter();
  const { items, isLoading } = useEquipmentChecks();

  // `mine` lists the soonest first, so the first upcoming check is the next one.
  const all = items ?? [];
  const dueNow = all.filter((check) => equipmentUrgency(check) !== "upcoming");
  const upcoming = all.filter((check) => equipmentUrgency(check) === "upcoming");

  const row = (check: EquipmentCheckItem) => {
    const urgency = equipmentUrgency(check);
    return (
      <ListCard
        key={check.id}
        title={check.title}
        subtitle={check.subtitle}
        label={urgency === "upcoming" ? "Next check" : "Check by"}
        value={formatIsoDate(check.due)}
        status={urgency === "upcoming" ? "current" : urgency}
        onPress={() => router.push(`/safety/equipment-check?check=${check.id}` as Href)}
      />
    );
  };

  return (
    <WhsScreen>
      <WhsHeader title="Equipment Checks" subtitle="Ladders and safety steps to check" />

      {isLoading ? (
        <ActivityIndicator className="mt-10" />
      ) : (
        <View className="gap-4">
          {dueNow.length > 0 ? (
            <>
              <SectionTitle>Due now</SectionTitle>
              {dueNow.map(row)}
            </>
          ) : upcoming.length > 0 ? (
            <Text className="text-[14px] leading-5 text-[#64748b]">
              Nothing due. Your next check is on {formatIsoDate(upcoming[0].due)}.
            </Text>
          ) : null}
          {upcoming.length > 0 ? (
            <>
              <SectionTitle>Upcoming</SectionTitle>
              {upcoming.map(row)}
            </>
          ) : null}
          {all.length === 0 ? (
            <Text className="py-6 text-center text-[14px] text-[#64748b]">No equipment checks are assigned to you.</Text>
          ) : null}
        </View>
      )}
    </WhsScreen>
  );
}
