import { expect } from 'chai';
import { EventHandlers } from '../src/eventHandlers';
import { Client } from 'discord.js';

// Mock client for testing
const mockClient = {
  on: () => {},
  user: { tag: 'TestBot#0001' }
} as unknown as Client;

describe('EventHandlers', () => {
  it('should create event handlers instance', () => {
    const eventHandlers = new EventHandlers(mockClient);
    expect(eventHandlers).to.be.an('object');
  });

  it('should have proper logging capability', () => {
    const eventHandlers = new EventHandlers(mockClient);
    expect(eventHandlers).to.have.property('log');
  });
});