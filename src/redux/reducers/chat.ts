export interface Message {
  sender: 'user' | 'bot';
  text: string;
}

export interface Assistant {
  id: string;
  name: string;
  createdAt: number;
  messages: Message[];
}

export interface ChatState {
  assistants: Record<string, Assistant>;
  currentAssistantId: string | null;
}

export const ADD_ASSISTANT = 'ADD_ASSISTANT';
export const SELECT_ASSISTANT = 'SELECT_ASSISTANT';
export const ADD_MESSAGE = 'ADD_MESSAGE';

const initialState: ChatState = {
  assistants: {},
  currentAssistantId: null,
};

const chatReducer = (state = initialState, action: any): ChatState => {
  switch (action.type) {
    case ADD_ASSISTANT:
      const newAssistant = action.payload;
      return {
        ...state,
        assistants: {
          ...state.assistants,
          [newAssistant.id]: newAssistant,
        },
        currentAssistantId: newAssistant.id,
      };

    case SELECT_ASSISTANT:
      return {
        ...state,
        currentAssistantId: action.payload,
      };

    case ADD_MESSAGE:
      const { assistantId, message } = action.payload;
      const currentAssistant = state.assistants[assistantId];
      if (!currentAssistant) return state;

      return {
        ...state,
        assistants: {
          ...state.assistants,
          [assistantId]: {
            ...currentAssistant,
            messages: [...currentAssistant.messages, message],
          },
        },
      };

    default:
      return state;
  }
};

export default chatReducer;