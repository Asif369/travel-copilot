class WorkspaceEngine {
  createFromLead(lead) {
    return {
      leadId: lead.id,

      status: "Draft",

      hotels: [],

      activities: [],

      transport: [],

      restaurants: [],

      itinerary: [],

      pricing: {
        cost: 0,
        selling: 0,
        profit: 0,
      },
    };
  }

  addHotel(workspace, hotel) {
    workspace.hotels.push(hotel);
  }

  addActivity(workspace, activity) {
    workspace.activities.push(activity);
  }

  addTransport(workspace, transport) {
    workspace.transport.push(transport);
  }

  removeHotel(workspace, hotelId) {
    workspace.hotels =
      workspace.hotels.filter(
        hotel => hotel.id !== hotelId
      );
  }

  clear(workspace) {
    workspace.hotels = [];
    workspace.activities = [];
    workspace.transport = [];
  }
}

const workspaceEngine = new WorkspaceEngine();

export default workspaceEngine;