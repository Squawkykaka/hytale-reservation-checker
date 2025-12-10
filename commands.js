import 'dotenv/config';
import { InstallGlobalCommands } from './utils.js';

// Simple test command
const CHECK_RESERVE_COMMAND = {
  name: 'check_reserve',
  description: 'Checks the reservation status for a hytale username',
  type: 1,
  integration_types: [0, 1],
  contexts: [0, 1, 2],
  options: [
    {
      type: 3, // STRING
      name: 'username',
      description: 'The Hytale username to check',
      required: true
    }
  ]
};


const ALL_COMMANDS = [CHECK_RESERVE_COMMAND];

InstallGlobalCommands(process.env.APP_ID, ALL_COMMANDS);
