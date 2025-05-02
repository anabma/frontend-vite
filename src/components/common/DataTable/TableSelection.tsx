import React from "react";
import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";

import { TableSelectionProps } from "./types";

export default function TableSelection<T>({
  selectedKeys,
  selectionActions,
  selectedItems,
  totalItems,
  onClearSelection,
}: TableSelectionProps<T>) {
  return (
    <div className="bg-content2 border border-divider rounded-lg p-2 mb-2 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <Icon
          icon="mingcute:check-fill"
          className="text-primary"
          width={20}
          height={20}
        />
        <span className="text-sm">
          {selectedKeys === "all"
            ? `Alla ${totalItems} objekt markerade`
            : `${(selectedKeys as Set<React.Key>).size} ${
                (selectedKeys as Set<React.Key>).size === 1
                  ? "objekt"
                  : "objekt"
              } markerade`}
        </span>
      </div>

      <div className="flex gap-2">
        {selectionActions.map((action, index) => (
          <Button
            key={index}
            color={action.color || "primary"}
            variant={action.variant || "light"}
            size="sm"
            startContent={
              action.icon && <Icon icon={action.icon} width={18} height={18} />
            }
            onPress={() => action.onClick(selectedItems)}
          >
            {action.label}
          </Button>
        ))}
        <Button
          variant="flat"
          size="sm"
          color="primary"
          startContent={<Icon icon="tdesign:clear" width={16} height={16} />}
          onPress={onClearSelection}
        >
          Rensa
        </Button>
      </div>
    </div>
  );
}
