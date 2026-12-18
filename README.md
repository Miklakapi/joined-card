# Joined Card

![license](https://img.shields.io/badge/license-MIT-blue)

A Home Assistant dashboard card that joins two cards side by side into one rectangle.

The cards inside are ordinary ones, so their `visibility` conditions keep working.

## Installation

In HACS choose **⋮ > Custom repositories**, add `https://github.com/Miklakapi/joined-card` as type **Dashboard** and download **Joined Card**.

## Configuration

`left` and `right` are lists of cards. Each side shows the cards whose conditions are met, usually one of several variants:

```yaml
type: custom:joined-card
left:
  - type: tile
    entity: sensor.bedroom_temperature
right:
  - type: tile
    entity: sensor.bedroom_humidity
    color: blue
    visibility:
      - condition: not
        conditions:
          - { condition: numeric_state, entity: sensor.bedroom_humidity, below: 40 }
  - type: tile
    entity: sensor.bedroom_humidity
    color: orange
    visibility:
      - { condition: numeric_state, entity: sensor.bedroom_humidity, below: 40 }
```

In the dashboard editor all variants are visible at once.
