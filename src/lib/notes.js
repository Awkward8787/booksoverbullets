export const notes = [
  {
    slug: "a-sentence-not-a-slogan",
    title: "A sentence, not a slogan",
    description:
      "Books Over Bullets treats its name as a sentence with a duty in it: study practiced in public until it is ordinary.",
    dek: "The phrase can be worn like a boast. The organization treats it as a sentence with a duty in it.",
    paragraphs: [
      "Books Over Bullets is easy to print and easy to misunderstand. The phrase can be worn like a boast, waved like a taunt, or reduced to a poster that asks nothing of the person holding it. The organization treats the phrase as a sentence with a duty in it.",
      "A sentence commits the speaker. It says that when harm is offered as the ordinary answer, another answer has to be practiced until it is ordinary too. That answer is study: reading, argument, memory, and the patience to hear a sentence all the way through.",
      "Violence is a fact of what happens when a person or a place runs out of other tools, or is taught that other tools are weakness. An education community answers that teaching directly. It builds the other tools in the open. Books are the instruments. Conversation is the method. Continuity is the point.",
      "This is why the seal is a book and a star, drawn in the language of a school badge. A badge is a claim you can be asked to live up to. The star marks a direction: attention, held long enough to be of use, turned away from the reflex that ends an argument by harming a person.",
      "The work is a practice. If you are here to understand it, start with the programs. If you are here to resource it, review a gift. If you are here to carry the mark, look at the collection, and remember that a shirt cannot stand in for the sentence.",
    ],
  },
  {
    slug: "pride-without-contempt",
    title: "Pride without contempt",
    description:
      "Pride, for Books Over Bullets, is the decision to carry your name and your work at full height, with no need to shrink someone else.",
    dek: "Pride here means carrying your name, your people, and your effort at full height.",
    paragraphs: [
      "Pride is a word people spend cheaply. It gets stapled to a weekend, a color, a winner’s lap. Books Over Bullets uses it in an older sense. Pride is the decision to carry your name, your people, and your effort at full height.",
      "Contempt is a counterfeit. It sorts a room into people who know and people who can be diminished. That sorting can feel like dignity for a moment. It trains the room to look for a target. The organization is built for a different standard: pride that is complete without an opponent.",
      "The pride we mean is specific. It is a student finishing a hard page. It is an adult returning to a text they were once waved away from. It is a neighborhood that can host an argument about history and keep the argument inside the language. It is a family that keeps books where they can be reached. Each of these stands on its own.",
      "Shame is a poor teacher. People become careful readers when someone stays, when the material is worth the trouble, and when a wrong answer can be said aloud and corrected with respect. A room that protects that kind of effort is doing the work.",
      "If you carry the seal, carry that standard with it. The mark says that intellect belongs in the community, and that the community is wide.",
    ],
  },
  {
    slug: "culture-is-part-of-the-lesson",
    title: "Culture is part of the lesson",
    description:
      "Cultural awareness at Books Over Bullets sits inside the curriculum: history, language, and art read with the same rigor as any other text.",
    dek: "History, language, and art belong in the lesson, read with the same rigor as any other text.",
    paragraphs: [
      "Language, history, music, faith traditions, food, and visual art are part of the lesson. They are how people recognize themselves in a curriculum, and how a community checks a story against its own memory. A reading program that treats culture as decoration will fail the people in the room.",
      "Books Over Bullets puts cultural awareness inside the work. A study circle can read a poem and a public document on the same afternoon. A conversation can ask what a neighborhood already knows. Materials can take the cultures of the people in the chairs as seriously as any assigned classic.",
      "This is a stricter standard. Culture is a way into rigor, and rigor still applies. A text has to be read. A claim has to survive a question. Attention aimed only at someone else’s canon teaches a quiet falsehood: that intelligence lives elsewhere and visits on special days.",
      "Awareness has a discipline of its own. It is study. It asks who wrote, who was left out, what the words meant in their time, and what they are being asked to do now. A person who can place themselves in a longer story has more than one way to answer a slight, a scarcity, or a fear.",
      "The projects on this site exist to resource that kind of lesson: books on a shelf, a circle that can meet, a public conversation, a program that treats culture as curriculum. Support is how those lessons stay possible. The organization would rather describe the work plainly than invent a record.",
    ],
  },
];

export function noteBySlug(slug) {
  return notes.find((note) => note.slug === slug) ?? null;
}
