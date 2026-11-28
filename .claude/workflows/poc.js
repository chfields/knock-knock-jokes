export const meta = {
  name: 'poc',
  description: 'Three slow phases, each writes one line about the topic',
  phases: [{ title: 'Draft' }, { title: 'Review' }, { title: 'Polish' }],
}
const topic = (args && args.topic) || 'lighthouses'
const lines = []
for (const title of ['Draft', 'Review', 'Polish']) {
  const line = await agent(
    `Phase ${title}. Run the shell command \`sleep 30\` first. Then reply with one short line about ${topic}, nothing else.`,
    { label: `${title.toLowerCase()}:${topic}`, phase: title },
  )
  lines.push(String(line))
}
return { topic, lines }
