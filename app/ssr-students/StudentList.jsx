"use client";

import { List } from "antd";

export default function StudentList({ data }) {
  return (
    <List
      bordered
      dataSource={data}
      renderItem={(item) => (
        <List.Item>
          {item.firstName} {item.lastName}
        </List.Item>
      )}
    />
  );
}
