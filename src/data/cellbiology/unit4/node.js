// A diagram box with four-part tap notes.
export const node = (id, x, y, w, h, label, color, what, how, example, exam) => ({
  id, type: 'rect', x, y, w, h, label, color,
  info: `What happens: ${what}\nHow: ${how}\nExample: ${example}\nExam line: ${exam}`,
});
