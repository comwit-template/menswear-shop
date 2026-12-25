/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";
import EventsPage from "@/services/admin/page/events";
import { adminRoutes } from "@/lib/admin-routes";
import { adminPageDecorators, adminPageParameters } from "./preview";
import { filledShop } from "../fixtures";

const meta = {
  id: "admin-events",
  title: "어드민/이벤트",
  component: EventsPage,
  decorators: adminPageDecorators,
  parameters: {
    ...adminPageParameters(adminRoutes.events),
    apiMock: { data: filledShop },
  },
  tags: ["!autodocs"],
} satisfies Meta<typeof EventsPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { name: "기본" };
/** 고치는 창을 열어 본다. */
export const Editing: Story = {
  name: "고치는 창",
  play: async ({ canvasElement }) => {
    await userEvent.click(
      await within(canvasElement).findByRole("button", {
        name: "겨울 아우터 기획전",
      }),
    );
    const body = within(canvasElement.ownerDocument.body);
    const dialog = within(
      await body.findByRole("dialog", { name: "이벤트 수정" }),
    );
    await expect(dialog.getByRole("textbox", { name: /^제목/ })).toHaveValue(
      "겨울 아우터 기획전",
    );
    await waitFor(() =>
      expect(
        dialog.getByRole("button", { name: "울 숏 하프코트 빼기" }),
      ).toBeVisible(),
    );
  },
};

export const Empty: Story = {
  name: "비어 있음",
  parameters: { apiMock: { mode: "empty" } },
};
export const Loading: Story = {
  name: "로딩",
  parameters: { apiMock: { mode: "loading" } },
};
export const Error: Story = {
  name: "오류",
  parameters: { apiMock: { mode: "error" } },
};
