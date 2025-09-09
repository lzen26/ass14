"use client";
import { Form, Input, Button, Select } from "antd";

export default function ExtracurricularForm() {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Form Data:", values);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #6dd5fa, #2980b9)",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 500,
          background: "white",
          borderRadius: 16,
          padding: 30,
          boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 25,
            fontSize: "24px",
            fontWeight: "bold",
            color: "#2980b9",
          }}
        >
           Extracurricular Registration 
        </h2>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
        >
          {/* Student Name */}
          <Form.Item
            name="studentName"
            label="Student Name"
            rules={[{ required: true, message: "Please enter student name" }]}
          >
            <Input placeholder="Enter your name" />
          </Form.Item>

          {/* Grade */}
          <Form.Item
            name="grade"
            label="Grade"
            rules={[{ required: true, message: "Please select grade" }]}
          >
            <Select placeholder="Select your grade">
              <Select.Option value="X">X</Select.Option>
              <Select.Option value="XI">XI</Select.Option>
              <Select.Option value="XII">XII</Select.Option>
            </Select>
          </Form.Item>

          {/* Extracurricular */}
          <Form.Item
            name="extracurricular"
            label="Extracurricular Activity"
            rules={[{ required: true, message: "Please select an activity" }]}
          >
            <Select placeholder="Select an activity">
              <Select.Option value="Basketball">Basketball</Select.Option>
              <Select.Option value="Futsal">Futsal</Select.Option>
              <Select.Option value="Music">Music</Select.Option>
            </Select>
          </Form.Item>

          {/* Reason */}
          <Form.Item
            name="reason"
            label="Reason for Joining"
            rules={[
              { required: true, message: "Please enter your reason" },
              { min: 10, message: "Reason must be at least 10 characters" },
            ]}
          >
            <Input.TextArea rows={4} placeholder="Write your reason (min 10 characters)" />
          </Form.Item>

          {/* Submit Button */}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              style={{
                background: "linear-gradient(135deg, #6dd5fa, #2980b9)",
                border: "none",
                borderRadius: 8,
                fontWeight: "bold",
              }}
            >
              Register 
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
