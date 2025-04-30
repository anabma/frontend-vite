import Circle from "@uiw/react-color-circle";
import { useState } from "react";

export default function ColorCircle() {
  const [hex, setHex] = useState("#17803d");

  return (
    <div>
      <Circle
        colors={[
          "#9dbbf8",
          "#357022",
          "#e85f5f",
          "#dbaff7",
          "#f5e469",
          "#855292",
          "#2196f3",
        ]}
        color={hex}
        pointProps={{
          style: {
            marginRight: 10,
            borderRadius: 30,
          },
        }}
        onChange={(color) => {
          setHex(color.hex);
        }}
      />
    </div>
  );
}
